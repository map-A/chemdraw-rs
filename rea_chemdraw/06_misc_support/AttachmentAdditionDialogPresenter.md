# 类反汇编规范：`AttachmentAdditionDialogPresenter`

- **所属子系统**：`06_misc_support`
- **二进制来源**：`ChemDrawBase`
- **方法总数**：4

## 1. 方法签名与入口表 (Method Signatures & Entry Table)

| 方法签名 (Demangled Signature) | 指令数 (Instructions) | 复杂度 (Complexity) |
| :--- | :--- | :--- |
| `AttachmentAdditionDialogPresenter::GetTitleMessage() const` | 4 | Trivial/Inline |
| `AttachmentAdditionDialogPresenter::SelectOrAddAttachmentPoint(CDAtom&)` | 90 | Complex |
| `AttachmentAdditionDialogPresenter::~AttachmentAdditionDialogPresenter()` | 18 | Medium |
| `AttachmentAdditionDialogPresenter::~AttachmentAdditionDialogPresenter()` | 19 | Medium |

## 2. 核心算法方法反汇编解析 (Core Methods Disassembly)

### `AttachmentAdditionDialogPresenter::SelectOrAddAttachmentPoint(CDAtom&)`

- **符号原名**：`__ZN33AttachmentAdditionDialogPresenter26SelectOrAddAttachmentPointER6CDAtom`
- **模块来源**：`ChemDrawBase`
- **汇编指令数**：90 行

```asm
000000000031d550	sub	sp, sp, #0x60
000000000031d554	stp	x22, x21, [sp, #0x30]
000000000031d558	stp	x20, x19, [sp, #0x40]
000000000031d55c	stp	x29, x30, [sp, #0x50]
000000000031d560	add	x29, sp, #0x50
000000000031d564	ldr	x8, [x0, #0x20]
000000000031d568	cbz	x8, 0x31d5f4
000000000031d56c	mov	x20, x1
000000000031d570	mov	x19, x0
000000000031d574	ldr	w8, [x1, #0xf0]
000000000031d578	cmp	w8, #0x10
000000000031d57c	b.ne	0x31d598
000000000031d580	ldr	w8, [x20, #0x138]
000000000031d584	cmp	w8, #0x5
000000000031d588	b.hs	0x31d598
000000000031d58c	mov	w9, #0x17
000000000031d590	lsr	w8, w9, w8
000000000031d594	tbnz	w8, #0x0, 0x31d5ec
000000000031d598	mov	x0, x19
000000000031d59c	bl	__ZNK25AttachmentDialogPresenter17GetNumConnectionsEv
000000000031d5a0	str	w0, [sp, #0x18]
000000000031d5a4	ldr	x1, [x19, #0x20]
000000000031d5a8	add	x3, x19, #0x30
000000000031d5ac	ldrsb	w8, [x19, #0x47]
000000000031d5b0	tbnz	w8, #0x1f, 0x31d5bc
000000000031d5b4	and	x8, x8, #0xff
000000000031d5b8	b	0x31d5c0
000000000031d5bc	ldr	x8, [x19, #0x38]
000000000031d5c0	cmp	x8, #0x0
000000000031d5c4	cset	w4, ne
000000000031d5c8	add	x2, sp, #0x18
000000000031d5cc	mov	x0, x20
000000000031d5d0	bl	__ZN6CDAtom27AddTentativeAttachmentPointERKS_RiRKNSt3__112basic_stringIcNS3_11char_traitsIcEENS3_9allocatorIcEEEEb
000000000031d5d4	strb	w0, [x19, #0x48]
000000000031d5d8	ldp	x29, x30, [sp, #0x50]
000000000031d5dc	ldp	x20, x19, [sp, #0x40]
000000000031d5e0	ldp	x22, x21, [sp, #0x30]
000000000031d5e4	add	sp, sp, #0x60
000000000031d5e8	ret
000000000031d5ec	mov	w0, #0x0
000000000031d5f0	b	0x31d5d8
000000000031d5f4	mov	w0, #0x20
000000000031d5f8	bl	0x5759d4 ; symbol stub for: ___cxa_allocate_exception
000000000031d5fc	mov	x19, x0
000000000031d600	adrp	x1, 767 ; 0x61c000
000000000031d604	add	x1, x1, #0xf9 ; literal pool for: "rootAtom"
000000000031d608	add	x0, sp, #0x18
000000000031d60c	bl	__ZNSt3__112basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEEC2B8ue170006ILi0EEEPKc
000000000031d610	adrp	x1, 783 ; 0x62c000
000000000031d614	add	x1, x1, #0x83a ; literal pool for: "/Users/jenkins/workspace/DSK/develop/ChemDrawMac/source/ChemDraw/DLLs/ChemDrawBase/X-Platform/AttachmentAdditionDialogPresenter.cpp"
000000000031d618	mov	x0, sp
000000000031d61c	bl	__ZNSt3__112basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEEC2B8ue170006ILi0EEEPKc
000000000031d620	mov	w21, #0x1
000000000031d624	add	x1, sp, #0x18
000000000031d628	mov	x2, sp
000000000031d62c	mov	x0, x19
000000000031d630	mov	w3, #0x21
000000000031d634	bl	0x574060 ; symbol stub for: __ZN22InternalErrorExceptionC1ERKNSt3__112basic_stringIcNS0_11char_traitsIcEENS0_9allocatorIcEEEES8_i
000000000031d638	mov	w21, #0x0
000000000031d63c	adrp	x1, 861 ; 0x67a000
000000000031d640	ldr	x1, [x1, #0x878] ; literal pool symbol address: __ZTI22InternalErrorException
000000000031d644	adrp	x2, 860 ; 0x679000
000000000031d648	ldr	x2, [x2, #0x3a0] ; literal pool symbol address: __ZN22InternalErrorExceptionD1Ev
000000000031d64c	mov	x0, x19
000000000031d650	bl	0x575a58 ; symbol stub for: ___cxa_throw
000000000031d654	brk	#0x1
000000000031d658	mov	x20, x0
000000000031d65c	ldrsb	w8, [sp, #0x17]
000000000031d660	tbz	w8, #0x1f, 0x31d66c
000000000031d664	ldr	x0, [sp]
000000000031d668	bl	0x5759a4 ; symbol stub for: __ZdlPv
000000000031d66c	ldrsb	w8, [sp, #0x2f]
000000000031d670	tbz	w8, #0x1f, 0x31d684
000000000031d674	ldr	x0, [sp, #0x18]
000000000031d678	bl	0x5759a4 ; symbol stub for: __ZdlPv
000000000031d67c	tbnz	w21, #0x0, 0x31d6a8
000000000031d680	b	0x31d6b0
000000000031d684	cbnz	w21, 0x31d6a8
000000000031d688	b	0x31d6b0
000000000031d68c	mov	x20, x0
000000000031d690	ldrsb	w8, [sp, #0x2f]
000000000031d694	tbz	w8, #0x1f, 0x31d6a8
000000000031d698	ldr	x0, [sp, #0x18]
000000000031d69c	bl	0x5759a4 ; symbol stub for: __ZdlPv
000000000031d6a0	b	0x31d6a8
000000000031d6a4	mov	x20, x0
000000000031d6a8	mov	x0, x19
000000000031d6ac	bl	0x575a10 ; symbol stub for: ___cxa_free_exception
000000000031d6b0	mov	x0, x20
000000000031d6b4	bl	0x5731b4 ; symbol stub for: __Unwind_Resume
```

### `AttachmentAdditionDialogPresenter::~AttachmentAdditionDialogPresenter()`

- **符号原名**：`__ZN33AttachmentAdditionDialogPresenterD0Ev`
- **模块来源**：`ChemDrawBase`
- **汇编指令数**：19 行

```asm
000000000031d884	stp	x20, x19, [sp, #-0x20]!
000000000031d888	stp	x29, x30, [sp, #0x10]
000000000031d88c	add	x29, sp, #0x10
000000000031d890	mov	x19, x0
000000000031d894	adrp	x8, 889 ; 0x696000
000000000031d898	add	x8, x8, #0xf80
000000000031d89c	add	x8, x8, #0x10
000000000031d8a0	str	x8, [x0], #0x50
000000000031d8a4	ldr	x1, [x19, #0x58]
000000000031d8a8	bl	__ZNSt3__16__treeINS_12__value_typeI10CDXDatumID9CDVariantEENS_19__map_value_compareIS2_S4_NS_4lessIS2_EELb1EEENS_9allocatorIS4_EEE7destroyEPNS_11__tree_nodeIS4_PvEE
000000000031d8ac	ldrsb	w8, [x19, #0x47]
000000000031d8b0	tbz	w8, #0x1f, 0x31d8bc
000000000031d8b4	ldr	x0, [x19, #0x30]
000000000031d8b8	bl	0x5759a4 ; symbol stub for: __ZdlPv
000000000031d8bc	mov	x0, x19
000000000031d8c0	bl	__ZN9PresenterD2Ev
000000000031d8c4	ldp	x29, x30, [sp, #0x10]
000000000031d8c8	ldp	x20, x19, [sp], #0x20
000000000031d8cc	b	0x5759a4 ; symbol stub for: __ZdlPv
```

### `AttachmentAdditionDialogPresenter::~AttachmentAdditionDialogPresenter()`

- **符号原名**：`__ZN33AttachmentAdditionDialogPresenterD1Ev`
- **模块来源**：`ChemDrawBase`
- **汇编指令数**：18 行

```asm
000000000031d83c	stp	x20, x19, [sp, #-0x20]!
000000000031d840	stp	x29, x30, [sp, #0x10]
000000000031d844	add	x29, sp, #0x10
000000000031d848	mov	x19, x0
000000000031d84c	adrp	x8, 889 ; 0x696000
000000000031d850	add	x8, x8, #0xf80
000000000031d854	add	x8, x8, #0x10
000000000031d858	str	x8, [x0], #0x50
000000000031d85c	ldr	x1, [x19, #0x58]
000000000031d860	bl	__ZNSt3__16__treeINS_12__value_typeI10CDXDatumID9CDVariantEENS_19__map_value_compareIS2_S4_NS_4lessIS2_EELb1EEENS_9allocatorIS4_EEE7destroyEPNS_11__tree_nodeIS4_PvEE
000000000031d864	ldrsb	w8, [x19, #0x47]
000000000031d868	tbz	w8, #0x1f, 0x31d874
000000000031d86c	ldr	x0, [x19, #0x30]
000000000031d870	bl	0x5759a4 ; symbol stub for: __ZdlPv
000000000031d874	mov	x0, x19
000000000031d878	ldp	x29, x30, [sp, #0x10]
000000000031d87c	ldp	x20, x19, [sp], #0x20
000000000031d880	b	__ZN9PresenterD2Ev
```

