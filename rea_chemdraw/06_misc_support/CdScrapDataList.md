# 类反汇编规范：`CdScrapDataList`

- **所属子系统**：`06_misc_support`
- **二进制来源**：`ChemDrawBase`
- **方法总数**：21

## 1. 方法签名与入口表 (Method Signatures & Entry Table)

| 方法签名 (Demangled Signature) | 指令数 (Instructions) | 复杂度 (Complexity) |
| :--- | :--- | :--- |
| `CdScrapDataList::CdScrapDataList(CdScrapDataList const&)` | 24 | Medium |
| `CdScrapDataList::CopyTo(CdScrapDataList&) const` | 24 | Medium |
| `CdScrapDataList::CdScrapDataList(CdScrapDataList const&)` | 1 | Trivial/Inline |
| `CdScrapDataList::operator=(CdScrapDataList const&)` | 14 | Medium |
| `CdScrapDataList::ReleaseAll()` | 27 | Medium |
| `CdScrapDataList::Add(CdScrapData*)` | 34 | Complex |
| `CdScrapDataList::IsPresentIn(CwPasteContext*) const` | 29 | Medium |
| `CdScrapDataList::CopyFromDocument(CdSelection const&, CdScrapDataList::IterationPreference)` | 47 | Complex |
| `CdScrapDataList::RebuildFromData(short, short, char**)` | 32 | Medium |
| `CdScrapDataList::HasData() const` | 20 | Medium |
| `CdScrapDataList::FindData() const` | 22 | Medium |
| `CdScrapDataList::FindDataType(ClipboardDataType) const` | 27 | Medium |
| `CdScrapDataList::GetFirst()` | 17 | Medium |
| `CdScrapDataList::GetNext()` | 20 | Medium |
| `CdScrapDataList::InsertInPicture(CwPortBase&, CdScrapDataList::IterationPreference) const` | 43 | Complex |
| `CdScrapDataList::PutOnClipboard(CdScrapDataList::IterationPreference, bool) const` | 43 | Complex |
| `CdScrapDataList::PasteInDocument(Page*, PastePreference) const` | 26 | Medium |
| `CdScrapDataList::PasteFromClipboard(Page*, PastePreference)` | 32 | Medium |
| `CdScrapDataList::~CdScrapDataList()` | 1 | Trivial/Inline |
| `CdScrapDataList::~CdScrapDataList()` | 5 | Medium |
| `CdScrapDataList::~CdScrapDataList()` | 246 | Complex |

## 2. 核心算法方法反汇编解析 (Core Methods Disassembly)

### `CdScrapDataList::~CdScrapDataList()`

- **符号原名**：`__ZN15CdScrapDataListD2Ev`
- **模块来源**：`ChemDrawBase`
- **汇编指令数**：246 行

```asm
0000000000063014	stp	x20, x19, [sp, #-0x20]!
0000000000063018	stp	x29, x30, [sp, #0x10]
000000000006301c	add	x29, sp, #0x10
0000000000063020	mov	x19, x0
0000000000063024	adrp	x8, 1563 ; 0x67e000
0000000000063028	add	x8, x8, #0xbe0
000000000006302c	add	x8, x8, #0x10
0000000000063030	str	x8, [x0]
0000000000063034	bl	__ZN15CdScrapDataList10ReleaseAllEv
0000000000063038	add	x0, x19, #0x8
000000000006303c	bl	__ZNSt3__110__list_impIP11CdScrapDataNS_9allocatorIS2_EEE5clearEv
0000000000063040	mov	x0, x19
0000000000063044	ldp	x29, x30, [sp, #0x10]
0000000000063048	ldp	x20, x19, [sp], #0x20
000000000006304c	ret
0000000000063050	bl	___clang_call_terminate
-[DocumentPropertiesWarningPopoverController init]:
0000000000063054	sub	sp, sp, #0x40
0000000000063058	stp	x22, x21, [sp, #0x10]
000000000006305c	stp	x20, x19, [sp, #0x20]
0000000000063060	stp	x29, x30, [sp, #0x30]
0000000000063064	add	x29, sp, #0x30
0000000000063068	mov	x19, x0
000000000006306c	adrp	x8, 1637 ; 0x6c8000
0000000000063070	ldr	x0, [x8, #0x808] ; Objc class ref: bad class ref
0000000000063074	bl	_objc_msgSend$baseBundle
0000000000063078	mov	x29, x29
000000000006307c	bl	0x576004 ; symbol stub for: _objc_retainAutoreleasedReturnValue
0000000000063080	mov	x20, x0
0000000000063084	adrp	x8, 1637 ; 0x6c8000
0000000000063088	ldr	x8, [x8, #0xc80] ; Objc class ref: bad class ref
000000000006308c	stp	x19, x8, [sp]
0000000000063090	adrp	x8, 1635 ; 0x6c6000
0000000000063094	ldr	x1, [x8, #0x108]
0000000000063098	adrp	x2, 1614 ; 0x6b1000
000000000006309c	add	x2, x2, #0x218 ; Objc cfstring ref: @"bad cfstring ref"
00000000000630a0	mov	x0, sp
00000000000630a4	mov	x3, x20
00000000000630a8	bl	0x575f98 ; Objc message: _objc_msgSendSuper2
00000000000630ac	mov	x19, x0
00000000000630b0	mov	x0, x20
00000000000630b4	bl	0x575fd4 ; symbol stub for: _objc_release
00000000000630b8	cbz	x19, 0x630ec
00000000000630bc	adrp	x8, 1637 ; 0x6c8000
00000000000630c0	ldr	x0, [x8, #0x890] ; Objc class ref: bad class ref
00000000000630c4	bl	0x575ee4 ; symbol stub for: _objc_alloc_init
00000000000630c8	adrp	x8, 1637 ; 0x6c8000
00000000000630cc	ldrsw	x20, [x8, #0xe84]
00000000000630d0	ldr	x8, [x19, x20]
00000000000630d4	str	x0, [x19, x20]
00000000000630d8	mov	x0, x8
00000000000630dc	bl	0x575fd4 ; symbol stub for: _objc_release
00000000000630e0	ldr	x0, [x19, x20]
00000000000630e4	mov	x2, x19
00000000000630e8	bl	"_objc_msgSend$setContentViewController:"
00000000000630ec	mov	x0, x19
00000000000630f0	ldp	x29, x30, [sp, #0x30]
00000000000630f4	ldp	x20, x19, [sp, #0x20]
00000000000630f8	ldp	x22, x21, [sp, #0x10]
00000000000630fc	add	sp, sp, #0x40
0000000000063100	ret
0000000000063104	mov	x21, x0
0000000000063108	b	0x63114
000000000006310c	mov	x21, x0
0000000000063110	mov	x20, x19
0000000000063114	mov	x0, x20
0000000000063118	bl	0x575fd4 ; symbol stub for: _objc_release
000000000006311c	mov	x0, x21
0000000000063120	bl	0x5731b4 ; symbol stub for: __Unwind_Resume
-[DocumentPropertiesWarningPopoverController close]:
0000000000063124	stp	x20, x19, [sp, #-0x20]!
0000000000063128	stp	x29, x30, [sp, #0x10]
000000000006312c	add	x29, sp, #0x10
0000000000063130	bl	_objc_msgSend$popover
0000000000063134	mov	x29, x29
0000000000063138	bl	0x576004 ; symbol stub for: _objc_retainAutoreleasedReturnValue
000000000006313c	mov	x19, x0
0000000000063140	bl	_objc_msgSend$close
0000000000063144	mov	x0, x19
0000000000063148	ldp	x29, x30, [sp, #0x10]
000000000006314c	ldp	x20, x19, [sp], #0x20
0000000000063150	b	0x575fd4 ; symbol stub for: _objc_release
0000000000063154	mov	x20, x0
0000000000063158	mov	x0, x19
000000000006315c	bl	0x575fd4 ; symbol stub for: _objc_release
0000000000063160	mov	x0, x20
0000000000063164	bl	0x5731b4 ; symbol stub for: __Unwind_Resume
-[DocumentPropertiesWarningPopoverController viewDidLoad]:
0000000000063168	sub	sp, sp, #0x30
000000000006316c	stp	x20, x19, [sp, #0x10]
0000000000063170	stp	x29, x30, [sp, #0x20]
0000000000063174	add	x29, sp, #0x20
0000000000063178	mov	x19, x0
000000000006317c	adrp	x8, 1637 ; 0x6c8000
0000000000063180	ldr	x8, [x8, #0xc80] ; Objc class ref: bad class ref
0000000000063184	stp	x0, x8, [sp]
0000000000063188	adrp	x8, 1637 ; 0x6c8000
000000000006318c	ldr	x1, [x8, #0x570]
0000000000063190	mov	x0, sp
0000000000063194	bl	0x575f98 ; Objc message: _objc_msgSendSuper2
0000000000063198	mov	x0, x19
000000000006319c	bl	_objc_msgSend$popover
00000000000631a0	mov	x29, x29
00000000000631a4	bl	0x576004 ; symbol stub for: _objc_retainAutoreleasedReturnValue
00000000000631a8	mov	x19, x0
00000000000631ac	mov	w2, #0x1
00000000000631b0	bl	"_objc_msgSend$setBehavior:"
00000000000631b4	mov	x0, x19
00000000000631b8	bl	0x575fd4 ; symbol stub for: _objc_release
00000000000631bc	ldp	x29, x30, [sp, #0x20]
00000000000631c0	ldp	x20, x19, [sp, #0x10]
00000000000631c4	add	sp, sp, #0x30
00000000000631c8	ret
00000000000631cc	mov	x20, x0
00000000000631d0	mov	x0, x19
00000000000631d4	bl	0x575fd4 ; symbol stub for: _objc_release
00000000000631d8	mov	x0, x20
00000000000631dc	bl	0x5731b4 ; symbol stub for: __Unwind_Resume
-[DocumentPropertiesWarningPopoverController showWarningForProperties:relativeToView:]:
00000000000631e0	sub	sp, sp, #0x40
00000000000631e4	stp	x22, x21, [sp, #0x10]
00000000000631e8	stp	x20, x19, [sp, #0x20]
00000000000631ec	stp	x29, x30, [sp, #0x30]
00000000000631f0	add	x29, sp, #0x30
00000000000631f4	mov	x21, x2
00000000000631f8	mov	x20, x0
00000000000631fc	mov	x0, x3
0000000000063200	bl	0x575fe0 ; symbol stub for: _objc_retain
0000000000063204	mov	x19, x0
0000000000063208	ldp	x9, x8, [x21, #0x48]
000000000006320c	sub	x8, x8, x9
0000000000063210	cmp	x8, #0x38
0000000000063214	b.ne	0x6322c
0000000000063218	adrp	x2, 1614 ; 0x6b1000
000000000006321c	add	x2, x2, #0x238 ; Objc cfstring ref: @"bad cfstring ref"
0000000000063220	mov	x0, x20
0000000000063224	bl	"_objc_msgSend$setMessage:"
0000000000063228	b	0x6327c
000000000006322c	asr	x8, x8, #3
0000000000063230	mov	x9, #0x6db7
0000000000063234	movk	x9, #0xb6db, lsl #16
0000000000063238	movk	x9, #0xdb6d, lsl #32
000000000006323c	movk	x9, #0x6db6, lsl #48
0000000000063240	mul	x8, x8, x9
0000000000063244	adrp	x9, 1637 ; 0x6c8000
0000000000063248	ldr	x0, [x9, #0x778] ; Objc class ref: bad class ref
000000000006324c	str	x8, [sp]
0000000000063250	adrp	x2, 1614 ; 0x6b1000
0000000000063254	add	x2, x2, #0x258 ; Objc cfstring ref: @"bad cfstring ref"
0000000000063258	bl	"_objc_msgSend$stringWithFormat:"
000000000006325c	mov	x29, x29
0000000000063260	bl	0x576004 ; symbol stub for: _objc_retainAutoreleasedReturnValue
0000000000063264	mov	x21, x0
0000000000063268	mov	x0, x20
000000000006326c	mov	x2, x21
0000000000063270	bl	"_objc_msgSend$setMessage:"
0000000000063274	mov	x0, x21
0000000000063278	bl	0x575fd4 ; symbol stub for: _objc_release
000000000006327c	mov	x0, x20
0000000000063280	bl	_objc_msgSend$popover
0000000000063284	mov	x29, x29
0000000000063288	bl	0x576004 ; symbol stub for: _objc_retainAutoreleasedReturnValue
000000000006328c	mov	x20, x0
0000000000063290	mov	x0, x19
0000000000063294	bl	_objc_msgSend$bounds
0000000000063298	mov	x0, x20
000000000006329c	mov	x2, x19
00000000000632a0	mov	w3, #0x3
00000000000632a4	bl	"_objc_msgSend$showRelativeToRect:ofView:preferredEdge:"
00000000000632a8	mov	x0, x20
00000000000632ac	bl	0x575fd4 ; symbol stub for: _objc_release
00000000000632b0	mov	x0, x19
00000000000632b4	ldp	x29, x30, [sp, #0x30]
00000000000632b8	ldp	x20, x19, [sp, #0x20]
00000000000632bc	ldp	x22, x21, [sp, #0x10]
00000000000632c0	add	sp, sp, #0x40
00000000000632c4	b	0x575fd4 ; symbol stub for: _objc_release
00000000000632c8	mov	x1, x21
00000000000632cc	mov	x21, x0
00000000000632d0	mov	x0, x1
00000000000632d4	b	0x632e0
00000000000632d8	mov	x21, x0
00000000000632dc	mov	x0, x20
00000000000632e0	bl	0x575fd4 ; symbol stub for: _objc_release
00000000000632e4	b	0x632ec
00000000000632e8	mov	x21, x0
00000000000632ec	mov	x0, x19
00000000000632f0	bl	0x575fd4 ; symbol stub for: _objc_release
00000000000632f4	mov	x0, x21
00000000000632f8	bl	0x5731b4 ; symbol stub for: __Unwind_Resume
-[DocumentPropertiesWarningPopoverController isShown]:
00000000000632fc	stp	x20, x19, [sp, #-0x20]!
0000000000063300	stp	x29, x30, [sp, #0x10]
0000000000063304	add	x29, sp, #0x10
0000000000063308	bl	_objc_msgSend$popover
000000000006330c	mov	x29, x29
0000000000063310	bl	0x576004 ; symbol stub for: _objc_retainAutoreleasedReturnValue
0000000000063314	mov	x19, x0
0000000000063318	bl	_objc_msgSend$isShown
000000000006331c	mov	x20, x0
0000000000063320	mov	x0, x19
0000000000063324	bl	0x575fd4 ; symbol stub for: _objc_release
0000000000063328	mov	x0, x20
000000000006332c	ldp	x29, x30, [sp, #0x10]
0000000000063330	ldp	x20, x19, [sp], #0x20
0000000000063334	ret
0000000000063338	mov	x20, x0
000000000006333c	mov	x0, x19
0000000000063340	bl	0x575fd4 ; symbol stub for: _objc_release
0000000000063344	mov	x0, x20
0000000000063348	bl	0x5731b4 ; symbol stub for: __Unwind_Resume
-[DocumentPropertiesWarningPopoverController popover]:
000000000006334c	adrp	x8, 1637 ; 0x6c8000
0000000000063350	ldrsw	x2, [x8, #0xe84]
0000000000063354	mov	w3, #0x1
0000000000063358	b	0x575f74 ; symbol stub for: _objc_getProperty
-[DocumentPropertiesWarningPopoverController setPopover:]:
000000000006335c	adrp	x8, 1637 ; 0x6c8000
0000000000063360	ldrsw	x3, [x8, #0xe84]
0000000000063364	b	0x576010 ; symbol stub for: _objc_setProperty_atomic
-[DocumentPropertiesWarningPopoverController message]:
0000000000063368	adrp	x8, 1637 ; 0x6c8000
000000000006336c	ldrsw	x2, [x8, #0xe88]
0000000000063370	mov	w3, #0x1
0000000000063374	b	0x575f74 ; symbol stub for: _objc_getProperty
-[DocumentPropertiesWarningPopoverController setMessage:]:
0000000000063378	adrp	x8, 1637 ; 0x6c8000
000000000006337c	ldrsw	x3, [x8, #0xe88]
0000000000063380	b	0x57601c ; symbol stub for: _objc_setProperty_atomic_copy
-[DocumentPropertiesWarningPopoverController .cxx_destruct]:
0000000000063384	stp	x20, x19, [sp, #-0x20]!
0000000000063388	stp	x29, x30, [sp, #0x10]
000000000006338c	add	x29, sp, #0x10
0000000000063390	mov	x19, x0
0000000000063394	adrp	x8, 1637 ; 0x6c8000
0000000000063398	ldrsw	x8, [x8, #0xe88]
000000000006339c	add	x0, x0, x8
00000000000633a0	mov	x1, #0x0
00000000000633a4	bl	0x576034 ; symbol stub for: _objc_storeStrong
00000000000633a8	adrp	x8, 1637 ; 0x6c8000
00000000000633ac	ldrsw	x8, [x8, #0xe84]
00000000000633b0	add	x0, x19, x8
00000000000633b4	mov	x1, #0x0
00000000000633b8	ldp	x29, x30, [sp, #0x10]
00000000000633bc	ldp	x20, x19, [sp], #0x20
00000000000633c0	b	0x576034 ; symbol stub for: _objc_storeStrong
```

### `CdScrapDataList::CopyFromDocument(CdSelection const&, CdScrapDataList::IterationPreference)`

- **符号原名**：`__ZN15CdScrapDataList16CopyFromDocumentERK11CdSelectionNS_19IterationPreferenceE`
- **模块来源**：`ChemDrawBase`
- **汇编指令数**：47 行

```asm
0000000000062a38	stp	x26, x25, [sp, #-0x50]!
0000000000062a3c	stp	x24, x23, [sp, #0x10]
0000000000062a40	stp	x22, x21, [sp, #0x20]
0000000000062a44	stp	x20, x19, [sp, #0x30]
0000000000062a48	stp	x29, x30, [sp, #0x40]
0000000000062a4c	add	x29, sp, #0x40
0000000000062a50	adrp	x21, 1706 ; 0x70c000
0000000000062a54	add	x21, x21, #0x824
0000000000062a58	ldr	w22, [x21]
0000000000062a5c	cmp	w2, #0x1
0000000000062a60	cinc	w8, w22, eq
0000000000062a64	str	w8, [x21]
0000000000062a68	add	x23, x0, #0x8
0000000000062a6c	ldr	x24, [x0, #0x10]
0000000000062a70	cmp	x24, x23
0000000000062a74	b.eq	0x62ac0
0000000000062a78	mov	x19, x2
0000000000062a7c	mov	x20, x1
0000000000062a80	mov	w25, #0x0
0000000000062a84	ldr	x0, [x24, #0x10]
0000000000062a88	ldr	x8, [x0]
0000000000062a8c	ldr	x8, [x8, #0x20]
0000000000062a90	mov	x1, x20
0000000000062a94	blr	x8
0000000000062a98	cbz	w0, 0x62ab0
0000000000062a9c	tst	w25, #0xffff
0000000000062aa0	csel	w8, w0, w25, eq
0000000000062aa4	cmp	w19, #0x1
0000000000062aa8	csel	w25, wzr, w8, eq
0000000000062aac	cbz	w19, 0x62ac8
0000000000062ab0	ldr	x24, [x24, #0x8]
0000000000062ab4	cmp	x24, x23
0000000000062ab8	b.ne	0x62a84
0000000000062abc	b	0x62acc
0000000000062ac0	mov	w25, #0x0
0000000000062ac4	b	0x62acc
0000000000062ac8	mov	x25, x8
0000000000062acc	str	w22, [x21]
0000000000062ad0	sxth	w0, w25
0000000000062ad4	ldp	x29, x30, [sp, #0x40]
0000000000062ad8	ldp	x20, x19, [sp, #0x30]
0000000000062adc	ldp	x22, x21, [sp, #0x20]
0000000000062ae0	ldp	x24, x23, [sp, #0x10]
0000000000062ae4	ldp	x26, x25, [sp], #0x50
0000000000062ae8	ret
0000000000062aec	str	w22, [x21]
0000000000062af0	bl	0x5731b4 ; symbol stub for: __Unwind_Resume
```

### `CdScrapDataList::InsertInPicture(CwPortBase&, CdScrapDataList::IterationPreference) const`

- **符号原名**：`__ZNK15CdScrapDataList15InsertInPictureER10CwPortBaseNS_19IterationPreferenceE`
- **模块来源**：`ChemDrawBase`
- **汇编指令数**：43 行

```asm
0000000000062d1c	stp	x26, x25, [sp, #-0x50]!
0000000000062d20	stp	x24, x23, [sp, #0x10]
0000000000062d24	stp	x22, x21, [sp, #0x20]
0000000000062d28	stp	x20, x19, [sp, #0x30]
0000000000062d2c	stp	x29, x30, [sp, #0x40]
0000000000062d30	add	x29, sp, #0x40
0000000000062d34	adrp	x21, 1706 ; 0x70c000
0000000000062d38	add	x21, x21, #0x824
0000000000062d3c	ldr	w22, [x21]
0000000000062d40	cmp	w2, #0x1
0000000000062d44	cinc	w8, w22, eq
0000000000062d48	str	w8, [x21]
0000000000062d4c	add	x23, x0, #0x8
0000000000062d50	ldr	x24, [x0, #0x10]
0000000000062d54	cmp	x24, x23
0000000000062d58	b.eq	0x62d9c
0000000000062d5c	mov	x19, x2
0000000000062d60	mov	x20, x1
0000000000062d64	mov	w25, #0x0
0000000000062d68	ldr	x0, [x24, #0x10]
0000000000062d6c	ldr	x8, [x0]
0000000000062d70	ldr	x8, [x8, #0x38]
0000000000062d74	mov	x1, x20
0000000000062d78	blr	x8
0000000000062d7c	cbz	w0, 0x62d8c
0000000000062d80	tst	w25, #0xffff
0000000000062d84	csel	w25, w0, w25, eq
0000000000062d88	cbz	w19, 0x62da0
0000000000062d8c	ldr	x24, [x24, #0x8]
0000000000062d90	cmp	x24, x23
0000000000062d94	b.ne	0x62d68
0000000000062d98	b	0x62da0
0000000000062d9c	mov	w25, #0x0
0000000000062da0	str	w22, [x21]
0000000000062da4	sxth	w0, w25
0000000000062da8	ldp	x29, x30, [sp, #0x40]
0000000000062dac	ldp	x20, x19, [sp, #0x30]
0000000000062db0	ldp	x22, x21, [sp, #0x20]
0000000000062db4	ldp	x24, x23, [sp, #0x10]
0000000000062db8	ldp	x26, x25, [sp], #0x50
0000000000062dbc	ret
0000000000062dc0	str	w22, [x21]
0000000000062dc4	bl	0x5731b4 ; symbol stub for: __Unwind_Resume
```

### `CdScrapDataList::PutOnClipboard(CdScrapDataList::IterationPreference, bool) const`

- **符号原名**：`__ZNK15CdScrapDataList14PutOnClipboardENS_19IterationPreferenceEb`
- **模块来源**：`ChemDrawBase`
- **汇编指令数**：43 行

```asm
0000000000062dc8	stp	x26, x25, [sp, #-0x50]!
0000000000062dcc	stp	x24, x23, [sp, #0x10]
0000000000062dd0	stp	x22, x21, [sp, #0x20]
0000000000062dd4	stp	x20, x19, [sp, #0x30]
0000000000062dd8	stp	x29, x30, [sp, #0x40]
0000000000062ddc	add	x29, sp, #0x40
0000000000062de0	adrp	x21, 1706 ; 0x70c000
0000000000062de4	add	x21, x21, #0x824
0000000000062de8	ldr	w22, [x21]
0000000000062dec	cmp	w1, #0x1
0000000000062df0	cinc	w8, w22, eq
0000000000062df4	str	w8, [x21]
0000000000062df8	add	x23, x0, #0x8
0000000000062dfc	ldr	x24, [x0, #0x10]
0000000000062e00	cmp	x24, x23
0000000000062e04	b.eq	0x62e48
0000000000062e08	mov	x19, x2
0000000000062e0c	mov	x20, x1
0000000000062e10	mov	w25, #0x0
0000000000062e14	ldr	x0, [x24, #0x10]
0000000000062e18	ldr	x8, [x0]
0000000000062e1c	ldr	x8, [x8, #0x40]
0000000000062e20	mov	x1, x19
0000000000062e24	blr	x8
0000000000062e28	cbz	w0, 0x62e38
0000000000062e2c	tst	w25, #0xffff
0000000000062e30	csel	w25, w0, w25, eq
0000000000062e34	cbz	w20, 0x62e4c
0000000000062e38	ldr	x24, [x24, #0x8]
0000000000062e3c	cmp	x24, x23
0000000000062e40	b.ne	0x62e14
0000000000062e44	b	0x62e4c
0000000000062e48	mov	w25, #0x0
0000000000062e4c	str	w22, [x21]
0000000000062e50	sxth	w0, w25
0000000000062e54	ldp	x29, x30, [sp, #0x40]
0000000000062e58	ldp	x20, x19, [sp, #0x30]
0000000000062e5c	ldp	x22, x21, [sp, #0x20]
0000000000062e60	ldp	x24, x23, [sp, #0x10]
0000000000062e64	ldp	x26, x25, [sp], #0x50
0000000000062e68	ret
0000000000062e6c	str	w22, [x21]
0000000000062e70	bl	0x5731b4 ; symbol stub for: __Unwind_Resume
```

### `CdScrapDataList::Add(CdScrapData*)`

- **符号原名**：`__ZN15CdScrapDataList3AddEP11CdScrapData`
- **模块来源**：`ChemDrawBase`
- **汇编指令数**：34 行

```asm
000000000006293c	stp	x20, x19, [sp, #-0x20]!
0000000000062940	stp	x29, x30, [sp, #0x10]
0000000000062944	add	x29, sp, #0x10
0000000000062948	cbz	x1, 0x62984
000000000006294c	mov	x19, x1
0000000000062950	mov	x20, x0
0000000000062954	mov	w0, #0x18
0000000000062958	bl	0x5759bc ; symbol stub for: __Znwm
000000000006295c	mov	w8, #0x0
0000000000062960	ldr	x9, [x20, #0x8]!
0000000000062964	stp	x20, x19, [x0, #0x8]
0000000000062968	str	x9, [x0]
000000000006296c	str	x0, [x9, #0x8]
0000000000062970	str	x0, [x20]
0000000000062974	ldr	x9, [x20, #0x10]
0000000000062978	add	x9, x9, #0x1
000000000006297c	str	x9, [x20, #0x10]
0000000000062980	b	0x62988
0000000000062984	mov	w8, #0xffce
0000000000062988	sxth	w0, w8
000000000006298c	ldp	x29, x30, [sp, #0x10]
0000000000062990	ldp	x20, x19, [sp], #0x20
0000000000062994	ret
0000000000062998	bl	0x5759f8 ; symbol stub for: ___cxa_begin_catch
000000000006299c	mov	x0, x19
00000000000629a0	bl	__ZN11CwReference7ReleaseEv
00000000000629a4	bl	0x575a04 ; symbol stub for: ___cxa_end_catch
00000000000629a8	mov	w8, #0xff94
00000000000629ac	b	0x62988
00000000000629b0	mov	x19, x0
00000000000629b4	bl	0x575a04 ; symbol stub for: ___cxa_end_catch
00000000000629b8	mov	x0, x19
00000000000629bc	bl	0x5731b4 ; symbol stub for: __Unwind_Resume
00000000000629c0	bl	___clang_call_terminate
```

### `CdScrapDataList::RebuildFromData(short, short, char**)`

- **符号原名**：`__ZN15CdScrapDataList15RebuildFromDataEssPPc`
- **模块来源**：`ChemDrawBase`
- **汇编指令数**：32 行

```asm
0000000000062af4	stp	x24, x23, [sp, #-0x40]!
0000000000062af8	stp	x22, x21, [sp, #0x10]
0000000000062afc	stp	x20, x19, [sp, #0x20]
0000000000062b00	stp	x29, x30, [sp, #0x30]
0000000000062b04	add	x29, sp, #0x30
0000000000062b08	cmp	w2, #0x1
0000000000062b0c	b.lt	0x62b5c
0000000000062b10	add	x22, x0, #0x8
0000000000062b14	ldr	x23, [x0, #0x10]
0000000000062b18	cmp	x23, x22
0000000000062b1c	b.eq	0x62b5c
0000000000062b20	mov	x19, x3
0000000000062b24	mov	x20, x2
0000000000062b28	mov	x21, x1
0000000000062b2c	ldr	x0, [x23, #0x10]
0000000000062b30	ldr	x8, [x0]
0000000000062b34	ldr	x8, [x8, #0x28]
0000000000062b38	mov	x1, x21
0000000000062b3c	mov	x2, x20
0000000000062b40	mov	x3, x19
0000000000062b44	blr	x8
0000000000062b48	cbnz	w0, 0x62b60
0000000000062b4c	ldr	x23, [x23, #0x8]
0000000000062b50	cmp	x23, x22
0000000000062b54	b.ne	0x62b2c
0000000000062b58	b	0x62b60
0000000000062b5c	mov	w0, #0x0
0000000000062b60	ldp	x29, x30, [sp, #0x30]
0000000000062b64	ldp	x20, x19, [sp, #0x20]
0000000000062b68	ldp	x22, x21, [sp, #0x10]
0000000000062b6c	ldp	x24, x23, [sp], #0x40
0000000000062b70	ret
```

### `CdScrapDataList::PasteFromClipboard(Page*, PastePreference)`

- **符号原名**：`__ZN15CdScrapDataList18PasteFromClipboardEP4Page15PastePreference`
- **模块来源**：`ChemDrawBase`
- **汇编指令数**：32 行

```asm
0000000000062edc	stp	x22, x21, [sp, #-0x30]!
0000000000062ee0	stp	x20, x19, [sp, #0x10]
0000000000062ee4	stp	x29, x30, [sp, #0x20]
0000000000062ee8	add	x29, sp, #0x20
0000000000062eec	add	x21, x0, #0x8
0000000000062ef0	ldr	x22, [x0, #0x10]
0000000000062ef4	cmp	x22, x21
0000000000062ef8	b.eq	0x62f40
0000000000062efc	mov	x19, x2
0000000000062f00	mov	x20, x1
0000000000062f04	ldr	x0, [x22, #0x10]
0000000000062f08	ldr	x8, [x0]
0000000000062f0c	ldr	x8, [x8, #0x30]
0000000000062f10	blr	x8
0000000000062f14	cbz	w0, 0x62f34
0000000000062f18	ldr	x0, [x22, #0x10]
0000000000062f1c	ldr	x8, [x0]
0000000000062f20	ldr	x8, [x8, #0x48]
0000000000062f24	mov	x1, x20
0000000000062f28	mov	x2, x19
0000000000062f2c	blr	x8
0000000000062f30	tbnz	w0, #0x0, 0x62f48
0000000000062f34	ldr	x22, [x22, #0x8]
0000000000062f38	cmp	x22, x21
0000000000062f3c	b.ne	0x62f04
0000000000062f40	mov	w0, #0x0
0000000000062f44	b	0x62f4c
0000000000062f48	mov	w0, #0x1
0000000000062f4c	ldp	x29, x30, [sp, #0x20]
0000000000062f50	ldp	x20, x19, [sp, #0x10]
0000000000062f54	ldp	x22, x21, [sp], #0x30
0000000000062f58	ret
```

### `CdScrapDataList::IsPresentIn(CwPasteContext*) const`

- **符号原名**：`__ZNK15CdScrapDataList11IsPresentInEP14CwPasteContext`
- **模块来源**：`ChemDrawBase`
- **汇编指令数**：29 行

```asm
00000000000629c4	stp	x22, x21, [sp, #-0x30]!
00000000000629c8	stp	x20, x19, [sp, #0x10]
00000000000629cc	stp	x29, x30, [sp, #0x20]
00000000000629d0	add	x29, sp, #0x20
00000000000629d4	cbz	x1, 0x62a24
00000000000629d8	add	x20, x0, #0x8
00000000000629dc	ldr	x21, [x0, #0x10]
00000000000629e0	cmp	x21, x20
00000000000629e4	b.eq	0x62a24
00000000000629e8	mov	x19, x1
00000000000629ec	ldr	x0, [x21, #0x10]
00000000000629f0	ldr	x8, [x0]
00000000000629f4	ldr	x8, [x8, #0x60]
00000000000629f8	blr	x8
00000000000629fc	mov	x1, x0
0000000000062a00	ldr	x8, [x19]
0000000000062a04	ldr	x8, [x8, #0x18]
0000000000062a08	mov	x0, x19
0000000000062a0c	blr	x8
0000000000062a10	cbnz	w0, 0x62a28
0000000000062a14	ldr	x21, [x21, #0x8]
0000000000062a18	cmp	x21, x20
0000000000062a1c	b.ne	0x629ec
0000000000062a20	b	0x62a28
0000000000062a24	mov	w0, #0x0
0000000000062a28	ldp	x29, x30, [sp, #0x20]
0000000000062a2c	ldp	x20, x19, [sp, #0x10]
0000000000062a30	ldp	x22, x21, [sp], #0x30
0000000000062a34	ret
```

### `CdScrapDataList::ReleaseAll()`

- **符号原名**：`__ZN15CdScrapDataList10ReleaseAllEv`
- **模块来源**：`ChemDrawBase`
- **汇编指令数**：27 行

```asm
00000000000628d0	stp	x22, x21, [sp, #-0x30]!
00000000000628d4	stp	x20, x19, [sp, #0x10]
00000000000628d8	stp	x29, x30, [sp, #0x20]
00000000000628dc	add	x29, sp, #0x20
00000000000628e0	add	x21, x0, #0x8
00000000000628e4	ldr	x20, [x0, #0x10]
00000000000628e8	cmp	x20, x21
00000000000628ec	b.eq	0x6292c
00000000000628f0	mov	x19, x0
00000000000628f4	ldr	x0, [x20, #0x10]
00000000000628f8	bl	__ZN11CwReference7ReleaseEv
00000000000628fc	ldp	x8, x22, [x20]
0000000000062900	str	x22, [x8, #0x8]
0000000000062904	ldr	x9, [x20, #0x8]
0000000000062908	str	x8, [x9]
000000000006290c	ldr	x8, [x19, #0x18]
0000000000062910	sub	x8, x8, #0x1
0000000000062914	str	x8, [x19, #0x18]
0000000000062918	mov	x0, x20
000000000006291c	bl	0x5759a4 ; symbol stub for: __ZdlPv
0000000000062920	mov	x20, x22
0000000000062924	cmp	x22, x21
0000000000062928	b.ne	0x628f4
000000000006292c	ldp	x29, x30, [sp, #0x20]
0000000000062930	ldp	x20, x19, [sp, #0x10]
0000000000062934	ldp	x22, x21, [sp], #0x30
0000000000062938	ret
```

### `CdScrapDataList::FindDataType(ClipboardDataType) const`

- **符号原名**：`__ZNK15CdScrapDataList12FindDataTypeE17ClipboardDataType`
- **模块来源**：`ChemDrawBase`
- **汇编指令数**：27 行

```asm
0000000000062c1c	stp	x22, x21, [sp, #-0x30]!
0000000000062c20	stp	x20, x19, [sp, #0x10]
0000000000062c24	stp	x29, x30, [sp, #0x20]
0000000000062c28	add	x29, sp, #0x20
0000000000062c2c	add	x21, x0, #0x8
0000000000062c30	ldr	x20, [x0, #0x10]
0000000000062c34	cmp	x20, x21
0000000000062c38	b.eq	0x62c64
0000000000062c3c	mov	x19, x1
0000000000062c40	ldr	x0, [x20, #0x10]
0000000000062c44	ldr	x8, [x0]
0000000000062c48	ldr	x8, [x8, #0x60]
0000000000062c4c	blr	x8
0000000000062c50	cmp	w0, w19
0000000000062c54	b.eq	0x62c6c
0000000000062c58	ldr	x20, [x20, #0x8]
0000000000062c5c	cmp	x20, x21
0000000000062c60	b.ne	0x62c40
0000000000062c64	mov	x0, #0x0
0000000000062c68	b	0x62c78
0000000000062c6c	ldr	x0, [x20, #0x10]
0000000000062c70	bl	__ZN11CwReference6AddRefEv
0000000000062c74	ldr	x0, [x20, #0x10]
0000000000062c78	ldp	x29, x30, [sp, #0x20]
0000000000062c7c	ldp	x20, x19, [sp, #0x10]
0000000000062c80	ldp	x22, x21, [sp], #0x30
0000000000062c84	ret
```

### `CdScrapDataList::PasteInDocument(Page*, PastePreference) const`

- **符号原名**：`__ZNK15CdScrapDataList15PasteInDocumentEP4Page15PastePreference`
- **模块来源**：`ChemDrawBase`
- **汇编指令数**：26 行

```asm
0000000000062e74	stp	x22, x21, [sp, #-0x30]!
0000000000062e78	stp	x20, x19, [sp, #0x10]
0000000000062e7c	stp	x29, x30, [sp, #0x20]
0000000000062e80	add	x29, sp, #0x20
0000000000062e84	add	x21, x0, #0x8
0000000000062e88	ldr	x22, [x0, #0x10]
0000000000062e8c	cmp	x22, x21
0000000000062e90	b.eq	0x62ec8
0000000000062e94	mov	x19, x2
0000000000062e98	mov	x20, x1
0000000000062e9c	ldr	x0, [x22, #0x10]
0000000000062ea0	ldr	x8, [x0]
0000000000062ea4	ldr	x8, [x8, #0x48]
0000000000062ea8	mov	x1, x20
0000000000062eac	mov	x2, x19
0000000000062eb0	blr	x8
0000000000062eb4	cbnz	w0, 0x62ecc
0000000000062eb8	ldr	x22, [x22, #0x8]
0000000000062ebc	cmp	x22, x21
0000000000062ec0	b.ne	0x62e9c
0000000000062ec4	b	0x62ecc
0000000000062ec8	mov	w0, #0x0
0000000000062ecc	ldp	x29, x30, [sp, #0x20]
0000000000062ed0	ldp	x20, x19, [sp, #0x10]
0000000000062ed4	ldp	x22, x21, [sp], #0x30
0000000000062ed8	ret
```

### `CdScrapDataList::CdScrapDataList(CdScrapDataList const&)`

- **符号原名**：`__ZN15CdScrapDataListC2ERKS_`
- **模块来源**：`ChemDrawBase`
- **汇编指令数**：24 行

```asm
00000000000627d4	stp	x20, x19, [sp, #-0x20]!
00000000000627d8	stp	x29, x30, [sp, #0x10]
00000000000627dc	add	x29, sp, #0x10
00000000000627e0	mov	x19, x0
00000000000627e4	adrp	x8, 1564 ; 0x67e000
00000000000627e8	add	x8, x8, #0xbe0
00000000000627ec	add	x8, x8, #0x10
00000000000627f0	add	x20, x0, #0x8
00000000000627f4	stp	x8, x20, [x0]
00000000000627f8	stp	xzr, xzr, [x0, #0x18]
00000000000627fc	str	x20, [x0, #0x10]
0000000000062800	mov	x0, x1
0000000000062804	mov	x1, x19
0000000000062808	bl	__ZNK15CdScrapDataList6CopyToERS_
000000000006280c	bl	__ZN14OSErrException10ThrowIfErrEs
0000000000062810	mov	x0, x19
0000000000062814	ldp	x29, x30, [sp, #0x10]
0000000000062818	ldp	x20, x19, [sp], #0x20
000000000006281c	ret
0000000000062820	mov	x19, x0
0000000000062824	mov	x0, x20
0000000000062828	bl	__ZNSt3__110__list_impIP11CdScrapDataNS_9allocatorIS2_EEE5clearEv
000000000006282c	mov	x0, x19
0000000000062830	bl	0x5731b4 ; symbol stub for: __Unwind_Resume
```

### `CdScrapDataList::CopyTo(CdScrapDataList&) const`

- **符号原名**：`__ZNK15CdScrapDataList6CopyToERS_`
- **模块来源**：`ChemDrawBase`
- **汇编指令数**：24 行

```asm
0000000000062834	stp	x22, x21, [sp, #-0x30]!
0000000000062838	stp	x20, x19, [sp, #0x10]
000000000006283c	stp	x29, x30, [sp, #0x20]
0000000000062840	add	x29, sp, #0x20
0000000000062844	add	x20, x0, #0x8
0000000000062848	ldr	x21, [x0, #0x10]
000000000006284c	cmp	x21, x20
0000000000062850	b.eq	0x62880
0000000000062854	mov	x19, x1
0000000000062858	ldr	x0, [x21, #0x10]
000000000006285c	bl	__ZN11CwReference6AddRefEv
0000000000062860	ldr	x1, [x21, #0x10]
0000000000062864	mov	x0, x19
0000000000062868	bl	__ZN15CdScrapDataList3AddEP11CdScrapData
000000000006286c	ldr	x21, [x21, #0x8]
0000000000062870	cmp	w0, #0x0
0000000000062874	ccmp	x21, x20, #0x4, eq
0000000000062878	b.ne	0x62858
000000000006287c	b	0x62884
0000000000062880	mov	w0, #0x0
0000000000062884	ldp	x29, x30, [sp, #0x20]
0000000000062888	ldp	x20, x19, [sp, #0x10]
000000000006288c	ldp	x22, x21, [sp], #0x30
0000000000062890	ret
```

### `CdScrapDataList::FindData() const`

- **符号原名**：`__ZNK15CdScrapDataList8FindDataEv`
- **模块来源**：`ChemDrawBase`
- **汇编指令数**：22 行

```asm
0000000000062bc4	stp	x20, x19, [sp, #-0x20]!
0000000000062bc8	stp	x29, x30, [sp, #0x10]
0000000000062bcc	add	x29, sp, #0x10
0000000000062bd0	add	x20, x0, #0x8
0000000000062bd4	ldr	x19, [x0, #0x10]
0000000000062bd8	cmp	x19, x20
0000000000062bdc	b.eq	0x62bfc
0000000000062be0	ldr	x0, [x19, #0x10]
0000000000062be4	ldr	x8, [x0]
0000000000062be8	ldr	x8, [x8, #0x18]
0000000000062bec	blr	x8
0000000000062bf0	cbnz	w0, 0x62c04
0000000000062bf4	ldr	x19, [x19, #0x8]
0000000000062bf8	b	0x62bd8
0000000000062bfc	mov	x0, #0x0
0000000000062c00	b	0x62c10
0000000000062c04	ldr	x0, [x19, #0x10]
0000000000062c08	bl	__ZN11CwReference6AddRefEv
0000000000062c0c	ldr	x0, [x19, #0x10]
0000000000062c10	ldp	x29, x30, [sp, #0x10]
0000000000062c14	ldp	x20, x19, [sp], #0x20
0000000000062c18	ret
```

### `CdScrapDataList::HasData() const`

- **符号原名**：`__ZNK15CdScrapDataList7HasDataEv`
- **模块来源**：`ChemDrawBase`
- **汇编指令数**：20 行

```asm
0000000000062b74	stp	x20, x19, [sp, #-0x20]!
0000000000062b78	stp	x29, x30, [sp, #0x10]
0000000000062b7c	add	x29, sp, #0x10
0000000000062b80	add	x19, x0, #0x8
0000000000062b84	ldr	x20, [x0, #0x10]
0000000000062b88	cmp	x20, x19
0000000000062b8c	b.eq	0x62bb4
0000000000062b90	ldr	x0, [x20, #0x10]
0000000000062b94	ldr	x8, [x0]
0000000000062b98	ldr	x8, [x8, #0x18]
0000000000062b9c	blr	x8
0000000000062ba0	cbnz	w0, 0x62bb8
0000000000062ba4	ldr	x20, [x20, #0x8]
0000000000062ba8	cmp	x20, x19
0000000000062bac	b.ne	0x62b90
0000000000062bb0	b	0x62bb8
0000000000062bb4	mov	w0, #0x0
0000000000062bb8	ldp	x29, x30, [sp, #0x10]
0000000000062bbc	ldp	x20, x19, [sp], #0x20
0000000000062bc0	ret
```

### `CdScrapDataList::GetNext()`

- **符号原名**：`__ZN15CdScrapDataList7GetNextEv`
- **模块来源**：`ChemDrawBase`
- **汇编指令数**：20 行

```asm
0000000000062ccc	stp	x20, x19, [sp, #-0x20]!
0000000000062cd0	stp	x29, x30, [sp, #0x10]
0000000000062cd4	add	x29, sp, #0x10
0000000000062cd8	add	x8, x0, #0x8
0000000000062cdc	ldr	x9, [x0, #0x20]
0000000000062ce0	cmp	x9, x8
0000000000062ce4	b.eq	0x62d08
0000000000062ce8	ldr	x9, [x9, #0x8]
0000000000062cec	str	x9, [x0, #0x20]
0000000000062cf0	cmp	x9, x8
0000000000062cf4	b.eq	0x62d08
0000000000062cf8	ldr	x19, [x9, #0x10]
0000000000062cfc	mov	x0, x19
0000000000062d00	bl	__ZN11CwReference6AddRefEv
0000000000062d04	b	0x62d0c
0000000000062d08	mov	x19, #0x0
0000000000062d0c	mov	x0, x19
0000000000062d10	ldp	x29, x30, [sp, #0x10]
0000000000062d14	ldp	x20, x19, [sp], #0x20
0000000000062d18	ret
```

### `CdScrapDataList::GetFirst()`

- **符号原名**：`__ZN15CdScrapDataList8GetFirstEv`
- **模块来源**：`ChemDrawBase`
- **汇编指令数**：17 行

```asm
0000000000062c88	stp	x20, x19, [sp, #-0x20]!
0000000000062c8c	stp	x29, x30, [sp, #0x10]
0000000000062c90	add	x29, sp, #0x10
0000000000062c94	add	x9, x0, #0x8
0000000000062c98	ldr	x8, [x0, #0x10]
0000000000062c9c	str	x8, [x0, #0x20]
0000000000062ca0	cmp	x8, x9
0000000000062ca4	b.eq	0x62cb8
0000000000062ca8	ldr	x19, [x8, #0x10]
0000000000062cac	mov	x0, x19
0000000000062cb0	bl	__ZN11CwReference6AddRefEv
0000000000062cb4	b	0x62cbc
0000000000062cb8	mov	x19, #0x0
0000000000062cbc	mov	x0, x19
0000000000062cc0	ldp	x29, x30, [sp, #0x10]
0000000000062cc4	ldp	x20, x19, [sp], #0x20
0000000000062cc8	ret
```

### `CdScrapDataList::operator=(CdScrapDataList const&)`

- **符号原名**：`__ZN15CdScrapDataListaSERKS_`
- **模块来源**：`ChemDrawBase`
- **汇编指令数**：14 行

```asm
0000000000062898	stp	x20, x19, [sp, #-0x20]!
000000000006289c	stp	x29, x30, [sp, #0x10]
00000000000628a0	add	x29, sp, #0x10
00000000000628a4	mov	x19, x1
00000000000628a8	mov	x20, x0
00000000000628ac	bl	__ZN15CdScrapDataList10ReleaseAllEv
00000000000628b0	mov	x0, x19
00000000000628b4	mov	x1, x20
00000000000628b8	bl	__ZNK15CdScrapDataList6CopyToERS_
00000000000628bc	bl	__ZN14OSErrException10ThrowIfErrEs
00000000000628c0	mov	x0, x20
00000000000628c4	ldp	x29, x30, [sp, #0x10]
00000000000628c8	ldp	x20, x19, [sp], #0x20
00000000000628cc	ret
```

### `CdScrapDataList::~CdScrapDataList()`

- **符号原名**：`__ZN15CdScrapDataListD0Ev`
- **模块来源**：`ChemDrawBase`
- **汇编指令数**：5 行

```asm
0000000000062f68	stp	x29, x30, [sp, #-0x10]!
0000000000062f6c	mov	x29, sp
0000000000062f70	bl	__ZN15CdScrapDataListD2Ev
0000000000062f74	ldp	x29, x30, [sp], #0x10
0000000000062f78	b	0x5759a4 ; symbol stub for: __ZdlPv
```

