# 类反汇编规范：`CdPasteScrapFormatsDesktop`

- **所属子系统**：`06_misc_support`
- **二进制来源**：`ChemDrawBase`
- **方法总数**：5

## 1. 方法签名与入口表 (Method Signatures & Entry Table)

| 方法签名 (Demangled Signature) | 指令数 (Instructions) | 复杂度 (Complexity) |
| :--- | :--- | :--- |
| `CdPasteScrapFormatsDesktop::CdPasteScrapFormatsDesktop()` | 68 | Complex |
| `CdPasteScrapFormatsDesktop::CdPasteScrapFormatsDesktop()` | 1 | Trivial/Inline |
| `CdPasteScrapFormatsDesktop::GetPictureScrapData()` | 11 | Medium |
| `CdPasteScrapFormatsDesktop::~CdPasteScrapFormatsDesktop()` | 1 | Trivial/Inline |
| `CdPasteScrapFormatsDesktop::~CdPasteScrapFormatsDesktop()` | 153 | Complex |

## 2. 核心算法方法反汇编解析 (Core Methods Disassembly)

### `CdPasteScrapFormatsDesktop::~CdPasteScrapFormatsDesktop()`

- **符号原名**：`__ZN26CdPasteScrapFormatsDesktopD0Ev`
- **模块来源**：`ChemDrawBase`
- **汇编指令数**：153 行

```asm
00000000002bd3a0	stp	x29, x30, [sp, #-0x10]!
00000000002bd3a4	mov	x29, sp
00000000002bd3a8	bl	__ZN15CdScrapDataListD2Ev
00000000002bd3ac	ldp	x29, x30, [sp], #0x10
00000000002bd3b0	b	0x5759a4 ; symbol stub for: __ZdlPv
+[NSImage(NSImageChemDrawAdditions) loadImageWithName:]:
00000000002bd3b4	stp	x22, x21, [sp, #-0x30]!
00000000002bd3b8	stp	x20, x19, [sp, #0x10]
00000000002bd3bc	stp	x29, x30, [sp, #0x20]
00000000002bd3c0	add	x29, sp, #0x20
00000000002bd3c4	mov	x0, x2
00000000002bd3c8	bl	0x575fe0 ; symbol stub for: _objc_retain
00000000002bd3cc	mov	x19, x0
00000000002bd3d0	adrp	x21, 1035 ; 0x6c8000
00000000002bd3d4	ldr	x0, [x21, #0x8f0] ; Objc class ref: bad class ref
00000000002bd3d8	mov	x2, x19
00000000002bd3dc	bl	"_objc_msgSend$imageNamed:"
00000000002bd3e0	mov	x29, x29
00000000002bd3e4	bl	0x576004 ; symbol stub for: _objc_retainAutoreleasedReturnValue
00000000002bd3e8	mov	x20, x0
00000000002bd3ec	cbnz	x0, 0x2bd408
00000000002bd3f0	ldr	x0, [x21, #0x8f0]
00000000002bd3f4	mov	x2, x19
00000000002bd3f8	bl	"_objc_msgSend$imageFromPrivateBundlesWithName:"
00000000002bd3fc	mov	x29, x29
00000000002bd400	bl	0x576004 ; symbol stub for: _objc_retainAutoreleasedReturnValue
00000000002bd404	mov	x20, x0
00000000002bd408	mov	x0, x19
00000000002bd40c	bl	0x575fd4 ; symbol stub for: _objc_release
00000000002bd410	mov	x0, x20
00000000002bd414	ldp	x29, x30, [sp, #0x20]
00000000002bd418	ldp	x20, x19, [sp, #0x10]
00000000002bd41c	ldp	x22, x21, [sp], #0x30
00000000002bd420	b	0x575f14 ; symbol stub for: _objc_autoreleaseReturnValue
00000000002bd424	b	0x2bd428
00000000002bd428	mov	x20, x0
00000000002bd42c	mov	x0, x19
00000000002bd430	bl	0x575fd4 ; symbol stub for: _objc_release
00000000002bd434	mov	x0, x20
00000000002bd438	bl	0x5731b4 ; symbol stub for: __Unwind_Resume
+[NSImage(NSImageChemDrawAdditions) imageFromPrivateBundlesWithName:]:
00000000002bd43c	sub	sp, sp, #0x140
00000000002bd440	stp	x28, x27, [sp, #0xe0]
00000000002bd444	stp	x26, x25, [sp, #0xf0]
00000000002bd448	stp	x24, x23, [sp, #0x100]
00000000002bd44c	stp	x22, x21, [sp, #0x110]
00000000002bd450	stp	x20, x19, [sp, #0x120]
00000000002bd454	stp	x29, x30, [sp, #0x130]
00000000002bd458	add	x29, sp, #0x130
00000000002bd45c	mov	x0, x2
00000000002bd460	adrp	x8, 957 ; 0x67a000
00000000002bd464	ldr	x8, [x8, #0xd70] ; literal pool symbol address: ___stack_chk_guard
00000000002bd468	ldr	x8, [x8]
00000000002bd46c	stur	x8, [x29, #-0x58]
00000000002bd470	bl	0x575fe0 ; symbol stub for: _objc_retain
00000000002bd474	mov	x19, x0
00000000002bd478	adrp	x8, 1035 ; 0x6c8000
00000000002bd47c	ldr	x0, [x8, #0x7d0] ; Objc class ref: bad class ref
00000000002bd480	adrp	x8, 1014 ; 0x6b3000
00000000002bd484	add	x8, x8, #0x5d8 ; Objc cfstring ref: @"bad cfstring ref"
00000000002bd488	stp	x8, xzr, [sp]
00000000002bd48c	adrp	x2, 1014 ; 0x6b3000
00000000002bd490	add	x2, x2, #0x5b8 ; Objc cfstring ref: @"bad cfstring ref"
00000000002bd494	bl	"_objc_msgSend$arrayWithObjects:"
00000000002bd498	mov	x29, x29
00000000002bd49c	bl	0x576004 ; symbol stub for: _objc_retainAutoreleasedReturnValue
00000000002bd4a0	movi.2d	v0, #0000000000000000
00000000002bd4a4	stp	q0, q0, [sp, #0x30]
00000000002bd4a8	stp	q0, q0, [sp, #0x10]
00000000002bd4ac	bl	0x575fe0 ; symbol stub for: _objc_retain
00000000002bd4b0	mov	x20, x0
00000000002bd4b4	add	x2, sp, #0x10
00000000002bd4b8	add	x3, sp, #0x58
00000000002bd4bc	mov	w4, #0x10
00000000002bd4c0	bl	"_objc_msgSend$countByEnumeratingWithState:objects:count:"
00000000002bd4c4	mov	x21, x0
00000000002bd4c8	cbz	x0, 0x2bd55c
00000000002bd4cc	ldr	x8, [sp, #0x20]
00000000002bd4d0	ldr	x24, [x8]
00000000002bd4d4	adrp	x25, 1035 ; 0x6c8000
00000000002bd4d8	mov	x26, #0x0
00000000002bd4dc	ldr	x8, [sp, #0x20]
00000000002bd4e0	ldr	x8, [x8]
00000000002bd4e4	cmp	x8, x24
00000000002bd4e8	b.eq	0x2bd4f4
00000000002bd4ec	mov	x0, x20
00000000002bd4f0	bl	0x575f5c ; symbol stub for: _objc_enumerationMutation
00000000002bd4f4	ldr	x8, [sp, #0x18]
00000000002bd4f8	ldr	x3, [x8, x26, lsl #3]
00000000002bd4fc	ldr	x0, [x25, #0x808]
00000000002bd500	mov	x2, x19
00000000002bd504	bl	"_objc_msgSend$bundleForResourceName:withExtension:"
00000000002bd508	mov	x29, x29
00000000002bd50c	bl	0x576004 ; symbol stub for: _objc_retainAutoreleasedReturnValue
00000000002bd510	mov	x23, x0
00000000002bd514	mov	x2, x19
00000000002bd518	bl	"_objc_msgSend$imageForResource:"
00000000002bd51c	mov	x29, x29
00000000002bd520	bl	0x576004 ; symbol stub for: _objc_retainAutoreleasedReturnValue
00000000002bd524	mov	x22, x0
00000000002bd528	mov	x0, x23
00000000002bd52c	bl	0x575fd4 ; symbol stub for: _objc_release
00000000002bd530	cbnz	x22, 0x2bd560
00000000002bd534	add	x26, x26, #0x1
00000000002bd538	cmp	x21, x26
00000000002bd53c	b.ne	0x2bd4dc
00000000002bd540	add	x2, sp, #0x10
00000000002bd544	add	x3, sp, #0x58
00000000002bd548	mov	x0, x20
00000000002bd54c	mov	w4, #0x10
00000000002bd550	bl	"_objc_msgSend$countByEnumeratingWithState:objects:count:"
00000000002bd554	mov	x21, x0
00000000002bd558	cbnz	x0, 0x2bd4d8
00000000002bd55c	mov	x22, #0x0
00000000002bd560	mov	x0, x20
00000000002bd564	bl	0x575fd4 ; symbol stub for: _objc_release
00000000002bd568	mov	x0, x20
00000000002bd56c	bl	0x575fd4 ; symbol stub for: _objc_release
00000000002bd570	mov	x0, x19
00000000002bd574	bl	0x575fd4 ; symbol stub for: _objc_release
00000000002bd578	ldur	x8, [x29, #-0x58]
00000000002bd57c	adrp	x9, 957 ; 0x67a000
00000000002bd580	ldr	x9, [x9, #0xd70] ; literal pool symbol address: ___stack_chk_guard
00000000002bd584	ldr	x9, [x9]
00000000002bd588	cmp	x9, x8
00000000002bd58c	b.ne	0x2bd5b4
00000000002bd590	mov	x0, x22
00000000002bd594	ldp	x29, x30, [sp, #0x130]
00000000002bd598	ldp	x20, x19, [sp, #0x120]
00000000002bd59c	ldp	x22, x21, [sp, #0x110]
00000000002bd5a0	ldp	x24, x23, [sp, #0x100]
00000000002bd5a4	ldp	x26, x25, [sp, #0xf0]
00000000002bd5a8	ldp	x28, x27, [sp, #0xe0]
00000000002bd5ac	add	sp, sp, #0x140
00000000002bd5b0	b	0x575f14 ; symbol stub for: _objc_autoreleaseReturnValue
00000000002bd5b4	bl	0x575ac4 ; symbol stub for: ___stack_chk_fail
00000000002bd5b8	b	0x2bd5d8
00000000002bd5bc	b	0x2bd5d8
00000000002bd5c0	mov	x21, x0
00000000002bd5c4	b	0x2bd5ec
00000000002bd5c8	mov	x21, x0
00000000002bd5cc	mov	x0, x23
00000000002bd5d0	bl	0x575fd4 ; symbol stub for: _objc_release
00000000002bd5d4	b	0x2bd5dc
00000000002bd5d8	mov	x21, x0
00000000002bd5dc	mov	x0, x20
00000000002bd5e0	bl	0x575fd4 ; symbol stub for: _objc_release
00000000002bd5e4	mov	x0, x20
00000000002bd5e8	bl	0x575fd4 ; symbol stub for: _objc_release
00000000002bd5ec	mov	x0, x19
00000000002bd5f0	bl	0x575fd4 ; symbol stub for: _objc_release
00000000002bd5f4	mov	x0, x21
00000000002bd5f8	bl	0x5731b4 ; symbol stub for: __Unwind_Resume
```

### `CdPasteScrapFormatsDesktop::CdPasteScrapFormatsDesktop()`

- **符号原名**：`__ZN26CdPasteScrapFormatsDesktopC2Ev`
- **模块来源**：`ChemDrawBase`
- **汇编指令数**：68 行

```asm
00000000002bd25c	sub	sp, sp, #0x40
00000000002bd260	stp	x22, x21, [sp, #0x10]
00000000002bd264	stp	x20, x19, [sp, #0x20]
00000000002bd268	stp	x29, x30, [sp, #0x30]
00000000002bd26c	add	x29, sp, #0x30
00000000002bd270	mov	x19, x0
00000000002bd274	bl	__ZN23CdPasteScrapFormatsBaseC2Ev
00000000002bd278	adrp	x8, 990 ; 0x69b000
00000000002bd27c	add	x8, x8, #0x88
00000000002bd280	str	x8, [x0]
00000000002bd284	str	xzr, [x0, #0x28]
00000000002bd288	add	x1, sp, #0xe
00000000002bd28c	bl	__Z28ReportEmbeddedScrapDataErrorP15CdScrapDataListRs
00000000002bd290	mov	w0, #0x28
00000000002bd294	bl	0x5759bc ; symbol stub for: __Znwm
00000000002bd298	mov	x20, x0
00000000002bd29c	str	xzr, [x0, #0x20]
00000000002bd2a0	movi.2d	v0, #0000000000000000
00000000002bd2a4	stp	q0, q0, [x0]
00000000002bd2a8	bl	__ZN11CwReferenceC2Ev
00000000002bd2ac	stp	xzr, xzr, [x20, #0x10]
00000000002bd2b0	str	xzr, [x20, #0x20]
00000000002bd2b4	adrp	x8, 990 ; 0x69b000
00000000002bd2b8	add	x8, x8, #0x920
00000000002bd2bc	add	x8, x8, #0x10
00000000002bd2c0	str	x8, [x20]
00000000002bd2c4	mov	x0, x19
00000000002bd2c8	mov	x1, x20
00000000002bd2cc	bl	__ZN15CdScrapDataList3AddEP11CdScrapData
00000000002bd2d0	strh	w0, [sp, #0xe]
00000000002bd2d4	mov	w0, #0x70
00000000002bd2d8	bl	0x5759bc ; symbol stub for: __Znwm
00000000002bd2dc	mov	x20, x0
00000000002bd2e0	mov	w1, #0x0
00000000002bd2e4	bl	__ZN15CdTextScrapDataC1E13TextPasteType
00000000002bd2e8	mov	x0, x19
00000000002bd2ec	mov	x1, x20
00000000002bd2f0	bl	__ZN15CdScrapDataList3AddEP11CdScrapData
00000000002bd2f4	strh	w0, [sp, #0xe]
00000000002bd2f8	mov	x0, #0x0
00000000002bd2fc	bl	__ZN18CdPictureScrapData7SCreateEP9CwPictMac
00000000002bd300	mov	x1, x0
00000000002bd304	str	x1, [x19, #0x28]
00000000002bd308	mov	x0, x19
00000000002bd30c	bl	__ZN15CdScrapDataList3AddEP11CdScrapData
00000000002bd310	mov	x0, x19
00000000002bd314	ldp	x29, x30, [sp, #0x30]
00000000002bd318	ldp	x20, x19, [sp, #0x20]
00000000002bd31c	ldp	x22, x21, [sp, #0x10]
00000000002bd320	add	sp, sp, #0x40
00000000002bd324	ret
00000000002bd328	b	0x2bd32c
00000000002bd32c	mov	x21, x0
00000000002bd330	mov	x0, x20
00000000002bd334	bl	0x5759a4 ; symbol stub for: __ZdlPv
00000000002bd338	b	0x2bd340
00000000002bd33c	mov	x21, x0
00000000002bd340	mov	x0, x21
00000000002bd344	bl	0x5759f8 ; symbol stub for: ___cxa_begin_catch
00000000002bd348	mov	w8, #0xff94
00000000002bd34c	strh	w8, [sp, #0xe]
00000000002bd350	bl	0x575a04 ; symbol stub for: ___cxa_end_catch
00000000002bd354	b	0x2bd310
00000000002bd358	mov	x20, x0
00000000002bd35c	mov	x0, x19
00000000002bd360	bl	__ZN15CdScrapDataListD2Ev
00000000002bd364	mov	x0, x20
00000000002bd368	bl	0x5731b4 ; symbol stub for: __Unwind_Resume
```

### `CdPasteScrapFormatsDesktop::GetPictureScrapData()`

- **符号原名**：`__ZN26CdPasteScrapFormatsDesktop19GetPictureScrapDataEv`
- **模块来源**：`ChemDrawBase`
- **汇编指令数**：11 行

```asm
00000000002bd370	stp	x20, x19, [sp, #-0x20]!
00000000002bd374	stp	x29, x30, [sp, #0x10]
00000000002bd378	add	x29, sp, #0x10
00000000002bd37c	mov	x19, x0
00000000002bd380	ldr	x0, [x0, #0x28]
00000000002bd384	cbz	x0, 0x2bd390
00000000002bd388	bl	__ZN11CwReference6AddRefEv
00000000002bd38c	ldr	x0, [x19, #0x28]
00000000002bd390	ldp	x29, x30, [sp, #0x10]
00000000002bd394	ldp	x20, x19, [sp], #0x20
00000000002bd398	ret
```

