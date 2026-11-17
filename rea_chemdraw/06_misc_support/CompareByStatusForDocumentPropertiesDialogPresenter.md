# 类反汇编规范：`CompareByStatusForDocumentPropertiesDialogPresenter`

- **所属子系统**：`06_misc_support`
- **二进制来源**：`ChemDrawBase`
- **方法总数**：4

## 1. 方法签名与入口表 (Method Signatures & Entry Table)

| 方法签名 (Demangled Signature) | 指令数 (Instructions) | 复杂度 (Complexity) |
| :--- | :--- | :--- |
| `CompareByStatusForDocumentPropertiesDialogPresenter::~CompareByStatusForDocumentPropertiesDialogPresenter()` | 24 | Medium |
| `CompareByStatusForDocumentPropertiesDialogPresenter::CompareByStatusForDocumentPropertiesDialogPresenter(DocumentPropertiesDialogPresenter const&, DocumentPropertiesDialogPresenter::SortOrder)` | 42 | Complex |
| `CompareByStatusForDocumentPropertiesDialogPresenter::~CompareByStatusForDocumentPropertiesDialogPresenter()` | 25 | Medium |
| `CompareByStatusForDocumentPropertiesDialogPresenter::operator()(DocumentProperty const&, DocumentProperty const&) const` | 31 | Medium |

## 2. 核心算法方法反汇编解析 (Core Methods Disassembly)

### `CompareByStatusForDocumentPropertiesDialogPresenter::CompareByStatusForDocumentPropertiesDialogPresenter(DocumentPropertiesDialogPresenter const&, DocumentPropertiesDialogPresenter::SortOrder)`

- **符号原名**：`__ZN51CompareByStatusForDocumentPropertiesDialogPresenterC2ERK33DocumentPropertiesDialogPresenterNS0_9SortOrderE`
- **模块来源**：`ChemDrawBase`
- **汇编指令数**：42 行

```asm
000000000018b344	stp	x20, x19, [sp, #-0x20]!
000000000018b348	stp	x29, x30, [sp, #0x10]
000000000018b34c	add	x29, sp, #0x10
000000000018b350	mov	x19, x0
000000000018b354	str	w2, [x0, #0x8]
000000000018b358	adrp	x8, 1278 ; 0x689000
000000000018b35c	add	x8, x8, #0x778
000000000018b360	add	x8, x8, #0x10
000000000018b364	str	x8, [x0]
000000000018b368	adrp	x8, 1309 ; 0x6a8000
000000000018b36c	add	x8, x8, #0x810
000000000018b370	add	x8, x8, #0x10
000000000018b374	mov	x20, x0
000000000018b378	str	x8, [x20, #0x10]!
000000000018b37c	ldur	q0, [x1, #0x8]
000000000018b380	ldr	x8, [x1, #0x18]
000000000018b384	str	xzr, [x0, #0x30]!
000000000018b388	stur	x8, [x0, #-0x8]
000000000018b38c	stur	q0, [x0, #-0x18]
000000000018b390	adrp	x8, 1278 ; 0x689000
000000000018b394	add	x8, x8, #0x640
000000000018b398	str	x8, [x20]
000000000018b39c	stp	xzr, xzr, [x0, #0x8]
000000000018b3a0	ldp	x8, x2, [x1, #0x20]
000000000018b3a4	sub	x9, x2, x8
000000000018b3a8	asr	x9, x9, #3
000000000018b3ac	mov	x10, #0x6db7
000000000018b3b0	movk	x10, #0xb6db, lsl #16
000000000018b3b4	movk	x10, #0xdb6d, lsl #32
000000000018b3b8	movk	x10, #0x6db6, lsl #48
000000000018b3bc	mul	x3, x9, x10
000000000018b3c0	mov	x1, x8
000000000018b3c4	bl	__ZNSt3__16vectorI16DocumentPropertyNS_9allocatorIS1_EEE16__init_with_sizeB8ue170006IPS1_S6_EEvT_T0_m
000000000018b3c8	mov	x0, x19
000000000018b3cc	ldp	x29, x30, [sp, #0x10]
000000000018b3d0	ldp	x20, x19, [sp], #0x20
000000000018b3d4	ret
000000000018b3d8	mov	x19, x0
000000000018b3dc	mov	x0, x20
000000000018b3e0	bl	__ZN9PresenterD2Ev
000000000018b3e4	mov	x0, x19
000000000018b3e8	bl	0x5731b4 ; symbol stub for: __Unwind_Resume
```

### `CompareByStatusForDocumentPropertiesDialogPresenter::operator()(DocumentProperty const&, DocumentProperty const&) const`

- **符号原名**：`__ZNK51CompareByStatusForDocumentPropertiesDialogPresenterclERK16DocumentPropertyS2_`
- **模块来源**：`ChemDrawBase`
- **汇编指令数**：31 行

```asm
000000000019261c	stp	x22, x21, [sp, #-0x30]!
0000000000192620	stp	x20, x19, [sp, #0x10]
0000000000192624	stp	x29, x30, [sp, #0x20]
0000000000192628	add	x29, sp, #0x20
000000000019262c	mov	x19, x2
0000000000192630	mov	x20, x0
0000000000192634	add	x21, x0, #0x10
0000000000192638	mov	x0, x21
000000000019263c	bl	__ZNK33DocumentPropertiesDialogPresenter15IndexOfPropertyERK16DocumentProperty
0000000000192640	mov	x22, x0
0000000000192644	mov	x0, x21
0000000000192648	mov	x1, x19
000000000019264c	bl	__ZNK33DocumentPropertiesDialogPresenter15IndexOfPropertyERK16DocumentProperty
0000000000192650	mov	x19, x0
0000000000192654	mov	x0, x21
0000000000192658	mov	x1, x22
000000000019265c	bl	__ZNK33DocumentPropertiesDialogPresenter25GetDocumentPropertyStatusEm
0000000000192660	mov	x22, x0
0000000000192664	mov	x0, x21
0000000000192668	mov	x1, x19
000000000019266c	bl	__ZNK33DocumentPropertiesDialogPresenter25GetDocumentPropertyStatusEm
0000000000192670	ldr	w8, [x20, #0x8]
0000000000192674	cmp	w22, w0
0000000000192678	cset	w9, lo
000000000019267c	cset	w10, hi
0000000000192680	cmp	w8, #0x0
0000000000192684	csel	w0, w9, w10, eq
0000000000192688	ldp	x29, x30, [sp, #0x20]
000000000019268c	ldp	x20, x19, [sp, #0x10]
0000000000192690	ldp	x22, x21, [sp], #0x30
0000000000192694	ret
```

### `CompareByStatusForDocumentPropertiesDialogPresenter::~CompareByStatusForDocumentPropertiesDialogPresenter()`

- **符号原名**：`__ZN51CompareByStatusForDocumentPropertiesDialogPresenterD0Ev`
- **模块来源**：`ChemDrawBase`
- **汇编指令数**：25 行

```asm
000000000018b3ec	sub	sp, sp, #0x30
000000000018b3f0	stp	x20, x19, [sp, #0x10]
000000000018b3f4	stp	x29, x30, [sp, #0x20]
000000000018b3f8	add	x29, sp, #0x20
000000000018b3fc	mov	x19, x0
000000000018b400	adrp	x8, 1278 ; 0x689000
000000000018b404	add	x8, x8, #0x778
000000000018b408	add	x8, x8, #0x10
000000000018b40c	mov	x9, x0
000000000018b410	str	x8, [x9], #0x30
000000000018b414	adrp	x8, 1278 ; 0x689000
000000000018b418	add	x8, x8, #0x640
000000000018b41c	mov	x20, x0
000000000018b420	str	x8, [x20, #0x10]!
000000000018b424	str	x9, [sp, #0x8]
000000000018b428	add	x0, sp, #0x8
000000000018b42c	bl	__ZNSt3__16vectorI16DocumentPropertyNS_9allocatorIS1_EEE16__destroy_vectorclB8ue170006Ev
000000000018b430	mov	x0, x20
000000000018b434	bl	__ZN9PresenterD2Ev
000000000018b438	mov	x0, x19
000000000018b43c	bl	0x5759a4 ; symbol stub for: __ZdlPv
000000000018b440	ldp	x29, x30, [sp, #0x20]
000000000018b444	ldp	x20, x19, [sp, #0x10]
000000000018b448	add	sp, sp, #0x30
000000000018b44c	ret
```

### `CompareByStatusForDocumentPropertiesDialogPresenter::~CompareByStatusForDocumentPropertiesDialogPresenter()`

- **符号原名**：`__ZN51CompareByStatusForDocumentPropertiesDialogPresenterD1Ev`
- **模块来源**：`ChemDrawBase`
- **汇编指令数**：24 行

```asm
000000000018a674	sub	sp, sp, #0x30
000000000018a678	stp	x20, x19, [sp, #0x10]
000000000018a67c	stp	x29, x30, [sp, #0x20]
000000000018a680	add	x29, sp, #0x20
000000000018a684	mov	x19, x0
000000000018a688	adrp	x8, 1279 ; 0x689000
000000000018a68c	add	x8, x8, #0x778
000000000018a690	add	x8, x8, #0x10
000000000018a694	mov	x9, x0
000000000018a698	str	x8, [x9], #0x30
000000000018a69c	adrp	x8, 1279 ; 0x689000
000000000018a6a0	add	x8, x8, #0x640
000000000018a6a4	mov	x20, x0
000000000018a6a8	str	x8, [x20, #0x10]!
000000000018a6ac	str	x9, [sp, #0x8]
000000000018a6b0	add	x0, sp, #0x8
000000000018a6b4	bl	__ZNSt3__16vectorI16DocumentPropertyNS_9allocatorIS1_EEE16__destroy_vectorclB8ue170006Ev
000000000018a6b8	mov	x0, x20
000000000018a6bc	bl	__ZN9PresenterD2Ev
000000000018a6c0	mov	x0, x19
000000000018a6c4	ldp	x29, x30, [sp, #0x20]
000000000018a6c8	ldp	x20, x19, [sp, #0x10]
000000000018a6cc	add	sp, sp, #0x30
000000000018a6d0	ret
```

